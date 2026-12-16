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
		"content": `<style>.b5zzq004j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.288 41.579a18.5 18.5 0 0 1-6.656-3.843m6.656 3.843L19.43 45.5h9.14l1.141-3.921M5.92 27.843l-2.825 2.95l4.57 7.915l3.967-.972M5.92 27.843a18.5 18.5 0 0 1 0-7.686m5.712-9.893l-3.967-.972l-4.57 7.916l2.825 2.949M29.712 6.421c2.463.8 4.731 2.11 6.656 3.843m-6.656-3.843L28.57 2.5h-9.14l-1.142 3.92M42.08 20.157l2.825-2.95l-4.57-7.915l-3.967.972m5.711 9.893a18.5 18.5 0 0 1 0 7.686m-5.711 9.893l3.967.972l4.57-7.916l-2.825-2.95M18.288 6.421c-2.464.8-4.731 2.11-6.656 3.843m24.736 27.471a18.5 18.5 0 0 1-6.657 3.843m5.114-11.328a12.5 12.5 0 1 1-3.478-16.362");
}

.smbksacni {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m34.825 30.25l-8.66-5");
}

.wzg4aubzr {
  cx: 24px;
  cy: 24px;
  r: 2.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="b5zzq004j"/><circle class="wzg4aubzr"/><path class="smbksacni"/>`,
		"fallback": "arcticons:gogs",
	});
}

export default Component;
