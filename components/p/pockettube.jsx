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
		"content": `<style>.my-lf3buc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.099 18.935c0-.671.544-1.215 1.215-1.215h3.533c.338 0 .667.105.942.302l1.991 1.422c.275.196.604.302.942.302h5.964c.67 0 1.215.544 1.215 1.215v8.104c0 .671-.544 1.215-1.215 1.215H17.314a1.216 1.216 0 0 1-1.215-1.215zm0 4.84H31.9");
}

.yjkv1-9qp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M43.112 14.394a5 5 0 0 0-3.533-3.533c-2.314-.894-24.732-1.332-31.236.025A5 5 0 0 0 4.81 14.42c-1.045 4.583-1.124 14.491.026 19.177A5 5 0 0 0 8.37 37.13c4.583 1.055 26.371 1.203 31.236 0a5 5 0 0 0 3.533-3.533c1.114-4.993 1.193-14.287-.026-19.203");
}
</style><path class="yjkv1-9qp"/><path class="my-lf3buc"/>`,
		"fallback": "arcticons:pockettube",
	});
}

export default Component;
