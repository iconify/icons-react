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
		"content": `<style>.h1g_0rbtn {
  cx: 36.951px;
  cy: 10.568px;
  r: 0.75px;
  fill: currentColor;
}

.rldw63x0p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.564 17.546s5.069 1.132 2.652 5.281c-.707 1.215-3.972 3.171-8.923 3.855c-5.635.802-12.92.295-12.92.295l16.42-11.494s1.073-.813 1.45-1.615c.343-.707 1.038-2.334 1.038-2.334s1.167-3.56 4.362-3.949c3.3-.424 4.244 3.041 4.244 3.041l1.744.743s.425.2.578.413c.153.188.271.46.271.46s.153.353-.389.353h-1.568s-1.603.094-1.603 2.075c0 1.261.79 3.3.79 3.3s.613 1.78.177 4.15c-.2 1.037-.672 2.299-1.368 3.324c0 0-1.06 2.216-9.89 5.21l1.968 3.193l7.922-1.18s1.356.32.401 1.18L5.5 41.132v-2.888l23.294-4.397s-2.275-5.255-7.51-3.758L5.5 36.066l10.173-7.71");
}
</style><path class="rldw63x0p"/><circle class="h1g_0rbtn"/>`,
		"fallback": "arcticons:roost",
	});
}

export default Component;
