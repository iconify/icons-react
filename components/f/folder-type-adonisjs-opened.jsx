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
		"content": `<style>.jcar0gb_m {
  fill: var(--svg-color--3a38c0, #3a38c0);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.mol833o7m {
  fill-rule: evenodd;
  d: path("M0 16.33c0 13.18 3.16 16.34 16.33 16.34c13.18 0 16.34-3.16 16.34-16.34S29.5 0 16.33 0S0 3.16 0 16.33m6.59 3.4L11.7 8.08c.86-1.96 2.53-3.02 4.62-3.02s3.76 1.06 4.63 3.02l5.12 11.65c.23.56.43 1.3.43 1.93a4.7 4.7 0 0 1-4.92 4.92c-.99 0-1.77-.25-2.56-.5a8 8 0 0 0-2.7-.53c-1.05 0-1.89.26-2.72.53c-.8.25-1.58.5-2.53.5a4.7 4.7 0 0 1-4.93-4.92c0-.64.2-1.37.44-1.93m9.74-9.62l-5.05 11.45c1.5-.7 3.22-1.04 5.05-1.04c1.77 0 3.56.34 5 1.04z");
}

.te4deacja {
  fill: var(--svg-color--3a38c0, #3a38c0);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.vbqjrfblb {
  fill: var(--svg-color--615fff, #615fff);
}

.x55c00bue {
  d: path("M0 0h32.67v32.67H0z");
}
</style><path class="te4deacja"/><path class="jcar0gb_m"/><g clip-path="url(#SVGgZK2neUT)" transform="translate(10 10)scale(.61226)" class="vbqjrfblb"><path clip-rule="evenodd" class="mol833o7m"/></g><defs><clipPath id="SVGgZK2neUT"><path class="x55c00bue"/></clipPath></defs>`,
		"fallback": "vscode-icons:folder-type-adonisjs-opened",
	});
}

export default Component;
