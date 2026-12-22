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
		"content": `<style>.dia5n2bax {
  fill: currentColor;
  d: path("M7 2h10a5 5 0 0 1 5 5v5.121a1 1 0 0 1-1.249.969a3 3 0 0 0-.747-.09h-3.995a3.02 3.02 0 0 0-2.141.882l-.002-.002a3 3 0 0 0-.184.205a.024.024 0 0 0-.031-.001a.93.93 0 0 1-.537.188a.92.92 0 0 1-.547-.155a.03.03 0 0 0-.032.003l-.194-.194l-1.634-1.633a3.83 3.83 0 0 0-5.414 0L2 15.586V7a5 5 0 0 1 5-5m4.158 5.221a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m-1.865 6.486l3.2 3.2a1 1 0 0 0 .213.163q-.008.017.005.03c.135.131.228.3.265.484q.005.019.024.02v2.401c-.001.251.029.503.09.746A1 1 0 0 1 12.121 22H7a5.01 5.01 0 0 1-4.846-3.763a1 1 0 0 0 .139-.116l4.414-4.414a1.83 1.83 0 0 1 2.586 0m7.414 1.586L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="dia5n2bax"/>`,
		"fallback": "coolicons:image-close-corner-fill-round",
	});
}

export default Component;
