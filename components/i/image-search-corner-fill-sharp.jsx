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
		"content": `<style>.enqciyblw {
  fill: currentColor;
  d: path("M13.851 13.898a6 6 0 0 0-.188.2q-.015-.011-.031-.001a.95.95 0 0 1-1.066.019a.03.03 0 0 0-.032.003l-.194-.194l-3.632-3.631a1 1 0 0 0-1.414 0L2 15.586V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v8.859a1 1 0 0 1-1.439.899a5.83 5.83 0 0 0-6.71 1.14m-2.693-6.677a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558M8 12.414l4.307 4.308a5.9 5.9 0 0 0-.084 2.097c.086.606.266 1.194.535 1.742A1 1 0 0 1 11.859 22H3a1 1 0 0 1-1-1v-2.676a1 1 0 0 0 .293-.203Zm13.321 7.493l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="enqciyblw"/>`,
		"fallback": "coolicons:image-search-corner-fill-sharp",
	});
}

export default Component;
