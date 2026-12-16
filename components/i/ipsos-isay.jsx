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
		"content": `<style>.eui-9bcnq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24.658 26.311l3.939 2.084q.768.34.658-.698l-.658-4.507l2.962-3.121q.987-1.157-.33-1.386l-4.267-.698l-2.304-4.158q-.468-.899-.987 0l-1.975 4.158l-4.268.698q-1.316.23-.329 1.386l2.952 3.121l-.648 4.507q-.11 1.038.648.698L24 26.311a.68.68 0 0 1 .658 0");
}

.mfv2hib7r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.408 30.47q0 6.94-5.913 6.94H24l-11.178 4.856q-1.965.698-1.965-.688V37.41H6.908q-1.316 0-1.316-1.386V6.886q0-1.386 1.316-1.386h26.954q8.546.688 8.546 9.015z");
}
</style><path class="mfv2hib7r"/><path class="eui-9bcnq"/>`,
		"fallback": "arcticons:ipsos-isay",
	});
}

export default Component;
