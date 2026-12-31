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
		"content": `<style>.lrglzubgc {
  fill: currentColor;
  d: path("M18 4.586V3a1 1 0 0 1 1-1h2a1 1 0 0 1 0 2h-1v1c0 .265-.105.52-.293.707L17.914 7.5l.793.793a1 1 0 0 1 0 1.414l-1.515 1.516a7.71 7.71 0 1 1-4.415-4.415l1.516-1.515a1 1 0 0 1 1.414 0l.793.793ZM6 14a1 1 0 0 0 2 0c0-.533.207-1.039.586-1.414A1.98 1.98 0 0 1 10 12a1 1 0 0 0 0-2a3.98 3.98 0 0 0-2.828 1.172A3.98 3.98 0 0 0 6 14");
}
</style><path class="lrglzubgc"/>`,
		"fallback": "coolicons:bomb-fill-sharp",
	});
}

export default Component;
