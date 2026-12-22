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
		"content": `<style>.zzj7tpbgl {
  fill: currentColor;
  d: path("M13.851 13.898a6 6 0 0 0-.188.2q-.015-.011-.031-.001a.95.95 0 0 1-1.066.019a.03.03 0 0 0-.032.003l-.194-.194l-1.632-1.631a3.83 3.83 0 0 0-5.414 0L2 15.586V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v4.859a1 1 0 0 1-1.439.899a5.83 5.83 0 0 0-6.71 1.14m-2.693-6.677a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m-1.865 6.486l3.014 3.015a5.9 5.9 0 0 0-.084 2.097c.086.606.266 1.194.535 1.742A1 1 0 0 1 11.859 22H7a5.01 5.01 0 0 1-4.846-3.763a1 1 0 0 0 .139-.116l4.414-4.414a1.83 1.83 0 0 1 2.586 0m12.028 6.2l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="zzj7tpbgl"/>`,
		"fallback": "coolicons:image-search-corner-fill-round",
	});
}

export default Component;
