import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.mol833o7m {
  fill-rule: evenodd;
  d: path("M0 16.33c0 13.18 3.16 16.34 16.33 16.34c13.18 0 16.34-3.16 16.34-16.34S29.5 0 16.33 0S0 3.16 0 16.33m6.59 3.4L11.7 8.08c.86-1.96 2.53-3.02 4.62-3.02s3.76 1.06 4.63 3.02l5.12 11.65c.23.56.43 1.3.43 1.93a4.7 4.7 0 0 1-4.92 4.92c-.99 0-1.77-.25-2.56-.5a8 8 0 0 0-2.7-.53c-1.05 0-1.89.26-2.72.53c-.8.25-1.58.5-2.53.5a4.7 4.7 0 0 1-4.93-4.92c0-.64.2-1.37.44-1.93m9.74-9.62l-5.05 11.45c1.5-.7 3.22-1.04 5.05-1.04c1.77 0 3.56.34 5 1.04z");
}

.vbqjrfblb {
  fill: var(--svg-color--615fff, #615fff);
}

.x55c00bue {
  d: path("M0 0h32.67v32.67H0z");
}
</style><g clip-path="url(#SVGgZK2neUT)" transform="translate(2 2)scale(.85716)" class="vbqjrfblb"><path clip-rule="evenodd" class="mol833o7m"/></g><defs><clipPath id="SVGgZK2neUT"><path class="x55c00bue"/></clipPath></defs>`,
		"fallback": "vscode-icons:file-type-adonisjs",
	});
}

export default Component;
