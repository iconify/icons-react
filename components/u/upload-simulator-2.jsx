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
		"content": `<style>.dmgtosbhq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m23.535 30.375l4.278-4.01c.96-.898.324-2.508-.991-2.508h-4.748c-1.315 0-1.951-1.61-.992-2.508l4.279-4.01M18.484 7.016c-4.825-2-9.016-2.1-11.292.176c-4.263 4.262-.193 15.243 9.09 24.526q1.36 1.36 2.76 2.568m10.531 6.722c4.801 1.977 8.968 2.067 11.235-.2c4.263-4.262.193-15.243-9.09-24.526q-1.217-1.217-2.466-2.312");
}

.xioj_zbpt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.016 29.516c-2 4.825-2.1 9.016.176 11.292c4.262 4.263 15.243.193 24.526-9.09q1.36-1.36 2.568-2.76m6.722-10.531c1.977-4.801 2.067-8.968-.2-11.235c-4.262-4.263-15.243-.193-24.526 9.09q-1.217 1.217-2.312 2.466");
}
</style><path class="xioj_zbpt"/><path class="dmgtosbhq"/>`,
		"fallback": "arcticons:upload-simulator-2",
	});
}

export default Component;
