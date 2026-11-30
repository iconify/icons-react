import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.i3v15ccwt {
  d: path("M21.9913 16C21.9554 18.4796 21.7715 19.8853 20.8284 20.8284C19.6569 22 17.7712 22 14 22H10C6.2288 22 4.3431 22 3.1716 20.8284C2 19.6569 2 17.7712 2 14V11");
}

.q5_edwbwp {
  d: path("M12 11.6V16.4");
}

.tv-s8rb8q {
  d: path("M9.6001 14H14.4001");
}

.vv5yb_bju {
  d: path("M22 11.7979C22 9.1655 22 7.8494 21.2305 6.9938C21.1598 6.9151 21.0849 6.8402 21.0062 6.7695C20.1506 6 18.8345 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.8468C13.2651 5.7626 12.9804 5.6447 12.7121 5.4954C12.2237 5.2237 11.8158 4.8158 11 4L10.4497 3.4497C10.1763 3.1763 10.0396 3.0396 9.8959 2.9205C9.2765 2.407 8.5167 2.0923 7.7156 2.0174C7.5298 2 7.3364 2 6.9497 2C6.0672 2 5.6259 2 5.2584 2.0694C3.6403 2.3746 2.3746 3.6403 2.0694 5.2584C2 5.6259 2 6.0672 2 6.9497");
}
</style><g class="hntgybcog"><path class="vv5yb_bju"/><path class="i3v15ccwt"/><path class="tv-s8rb8q"/><path class="q5_edwbwp"/></g>`,
		"fallback": "solar:folder-plus-broken",
	});
}

export default Component;
