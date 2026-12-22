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
		"content": `<style>.b2xnjyboc {
  fill: var(--svg-color--9c9c9c, #9c9c9c);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.nv_olb8ow {
  fill: var(--svg-color--d2d2d2, #d2d2d2);
  d: path("M17.3 10.08c1.08-1.1 3.16-.49 3.32 1.08c.1 1.04-.34 1.65-.85 2.5l-.17.22c-.91 1.71-1.9 3.35-2.88 5.02l-.86 1.46c-.28.46-.47.94-.88 1.32c-.51.5-1.3.68-1.97.44c-.83-.3-1.49-1.17-1.4-2.07c.07-.73.8-1.72 1.17-2.36l1.9-3.26c.44-.77.86-1.57 1.34-2.32c.43-.63.66-1.56 1.28-2.01zM7.98 29.61c-1.45-.92-1.11-2.82.34-3.55c.55-.27 2.24-.14 2.92-.14h5.67c.88 0 1.98-.13 2.82.13c.7.23 1.22.79 1.32 1.53a2.065 2.065 0 0 1-1.13 2.19c-.78.33-2.3.19-3.2.19H9.6c-.36 0-.75.04-1.11-.04c-.23-.04-.36-.16-.52-.33zm13.24-11.32c.17-.29.37-.54.65-.73c.58-.39 1.6-.44 2.17-.03c.5.35.69.79.99 1.29q.44.72.86 1.49c.04.08.11.12.15.2q.34.63.71 1.25a90 90 0 0 1 1.94 3.42c.36.65 1.18 1.78 1.29 2.47a2.15 2.15 0 0 1-.91 1.98c-.68.48-1.73.4-2.36-.13c-.57-.47-1.18-1.75-1.57-2.42c-.87-1.56-1.79-3.09-2.67-4.64l-1.08-1.88c-.11-.2-.28-.38-.34-.61c-.11-.41-.14-1.33.17-1.64z");
}

.p562r2biq {
  fill: var(--svg-color--9c9c9c, #9c9c9c);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="b2xnjyboc"/><path class="p562r2biq"/><path class="nv_olb8ow"/>`,
		"fallback": "vscode-icons:folder-type-agents-opened",
	});
}

export default Component;
