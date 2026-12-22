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
		"content": `<style>.ffity0bvp {
  fill: currentColor;
  d: path("M5 4h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3m10.389 9.975A3.001 3.001 0 0 0 15 8c-1.275 0-2.29.746-3 1.75c-.395-.559-.894-1.057-1.504-1.378c-1.592-.835-3.551-.216-4.26 1.46A3 3 0 0 0 6 10.997V11a3 3 0 0 0 2.611 2.975l-.318.318a.999.999 0 1 0 1.414 1.414L12 13.414l2.293 2.293a.999.999 0 1 0 1.414-1.414Zm-4.603-2.336C10.234 11.907 9.609 12 9 12a1 1 0 0 1-.707-.293A.997.997 0 0 1 9 10c.453 0 .837.275 1.128.602c.273.307.486.665.658 1.037m2.428 0c.172-.372.385-.73.658-1.037c.291-.327.675-.602 1.128-.602a.997.997 0 0 1 1 1a1 1 0 0 1-.293.707A1 1 0 0 1 15 12c-.609 0-1.234-.093-1.786-.361");
}
</style><path class="ffity0bvp"/>`,
		"fallback": "coolicons:gift-card-fill",
	});
}

export default Component;
