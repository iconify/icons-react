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
		"content": `<style>.c4348ab_x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.611 27.499c-2 0 1-7 3-7m13 0h3m-6 7h3m-7.37 1.5a6.5 6.5 0 0 1-4.126 1.5a6.47 6.47 0 0 1-3.88-1.285m-.307-10.22c1.13-.954 2.592-1.5 4.188-1.5c1.704 0 3.255.427 4.414 1.5");
}

.fk4mewbjl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M3.611 20.499h4l3 4.667l6-4.667l-9 7h-1zm17 0h4c4 0 1 7-3 7h-4c-4 0-1-7 3-7m9 0h4l-3 7h-4zm6 0l-3 7zm1.5 7c2.038-.001 5-7 3-7");
}

.ko_ahgeth {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.461 35.319a13.502 13.502 0 0 1-20.493-8.228m-.337-4.056c.131-2.258.842-4.373 2.153-6.392m3.977-3.964a13.502 13.502 0 0 1 19.853 6.216m.023 10.1a14 14 0 0 1-1.2 2.353M12.981 9.224l3.781 3.452m18.669 18.673l3.645 3.52m-7.615.45l3.521 3.644M9.144 13.129l3.645 3.52");
}

.th119wbbo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M38.611 20.499h3c6 0 1 7-3 7h-3zm-16 0c2 0-1 7-3 7");
}

.y8km-5kqo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.981 38.969c-7.362 5.348-17.52 4.548-23.96-1.886a18.45 18.45 0 0 1-4.71-8.004m-.018-10.09a18.5 18.5 0 0 1 2.843-5.86m3.845-3.905c7.316-5.514 17.57-4.842 24.1 1.58a18.43 18.43 0 0 1 4.832 8.146m.422 8.549c-.39 2.2-1.295 4.678-3.254 7.374");
}
</style><path class="y8km-5kqo"/><path class="ko_ahgeth"/><path class="fk4mewbjl"/><path class="th119wbbo"/><path class="c4348ab_x"/>`,
		"fallback": "arcticons:void-linux",
	});
}

export default Component;
