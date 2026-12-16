import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.r88n5_bui {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.41 26.599c0 2.07.814 4.063 2.268 5.528c2.808 2.819 6.629 2.808 9.062 1.486c2.973-1.618 9.657-6.464 2.71-26.549c0 9.492-14.04 10.45-14.04 19.535");
}

.rxjhjt16b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.841 17.372c-.33-4.017-1.2-7.037-2.301-10.308c0 9.492-14.04 10.45-14.04 19.535c0 4.669 3.777 6.717 3.777 6.717a20.9 20.9 0 0 0-.363 7.62l1.795-.297c-.881-3.072-.33-6.409-.276-6.74c2.313.926 4.691.661 6.387-.275c.82-.474 1.32-1.095 1.32-1.095");
}

.vvdma3b5s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.807 17.372c-.34-4.532-1.211-7.037-2.312-10.308c0 9.492-14.04 10.45-14.04 19.535a7.8 7.8 0 0 0 2.268 5.528c2.808 2.819 6.651 2.808 9.052 1.486c.82-.474 1.319-1.095 1.319-1.095");
}
</style><path class="r88n5_bui"/><path class="vvdma3b5s"/><path class="rxjhjt16b"/>`,
		"fallback": "arcticons:scottish-power",
	});
}

export default Component;
