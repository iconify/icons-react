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
		"content": `<style>.o31tmkbip {
  fill: currentColor;
  d: path("M9.25 4c.931 0 1.752.464 2.25 1.172A2.75 2.75 0 0 1 13.75 4h5.5c.966 0 1.75.784 1.75 1.75v12.5A1.75 1.75 0 0 1 19.25 20h-5.5a2.74 2.74 0 0 1-2.25-1.173A2.74 2.74 0 0 1 9.25 20h-5.5A1.75 1.75 0 0 1 2 18.25V5.75C2 4.784 2.784 4 3.75 4zm-5.5 1a.75.75 0 0 0-.75.75v12.5c0 .414.336.75.75.75h5.5A1.75 1.75 0 0 0 11 17.25V6.75A1.75 1.75 0 0 0 9.25 5zm10 0A1.75 1.75 0 0 0 12 6.75v10.5c0 .966.784 1.75 1.75 1.75h5.5a.75.75 0 0 0 .75-.75V5.75a.75.75 0 0 0-.75-.75zM8.5 13a.5.5 0 0 1 0 1h-3a.5.5 0 0 1 0-1zm9 0a.5.5 0 0 1 0 1h-3a.5.5 0 0 1 0-1zm-9-4a.5.5 0 0 1 0 1h-3a.5.5 0 0 1 0-1zm9 0a.5.5 0 0 1 0 1h-3a.5.5 0 0 1 0-1z");
}
</style><path class="o31tmkbip"/>`,
		"fallback": "fluent:book-open-text-24-light",
	});
}

export default Component;
