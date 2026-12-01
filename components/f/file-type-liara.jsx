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
		"content": `<style>.e6ohnx83n {
  stop-color: var(--svg-color--69f0ae, #69f0ae);
}

.fqlolabaa {
  stop-color: var(--svg-color--4fc3f7, #4fc3f7);
}

.hi_6j1bom {
  d: path("M8.52 12.49c0-.53.37-.75.82-.48l3.86 2.26c.45.26.82.9.82 1.44v4.6c0 .52-.37.74-.82.47l-3.86-2.26c-.45-.26-.82-.9-.82-1.44z");
}

.ka_ui7q9x {
  d: path("M9.86 11.36c-.45-.27-.45-.7 0-.97l3.82-2.3a1.7 1.7 0 0 1 1.62 0l3.89 2.34c.44.27.44.7 0 .97l-3.83 2.3c-.44.26-1.17.26-1.62 0z");
}

.y8mruipzo {
  d: path("M15.02 15.7c0-.52.37-1.17.82-1.43L19.7 12c.45-.26.82-.05.82.48v4.6c0 .52-.37 1.17-.82 1.43l-3.86 2.26c-.45.27-.82.05-.82-.48z");
}
</style><g transform="translate(0 .15)scale(.98666)"><defs><linearGradient id="SVGEHpaZcAU" x1="11.33" x2="90.3" y1="8.2" y2="10.76" gradientTransform="matrix(.15939 0 0 .16254 6.39 6.04)" gradientUnits="userSpaceOnUse"><stop offset="0" class="e6ohnx83n"/><stop offset="1" class="fqlolabaa"/></linearGradient><linearGradient id="SVGeJCxodHS" x1="11.33" x2="90.3" y1="8.2" y2="10.76" gradientTransform="matrix(.15939 0 0 .16253 6.71 6.04)" gradientUnits="userSpaceOnUse"><stop offset="0" class="e6ohnx83n"/><stop offset="1" class="fqlolabaa"/></linearGradient><linearGradient id="SVGiEfnJdZs" x1="11.33" x2="90.3" y1="8.2" y2="10.76" gradientTransform="matrix(.15784 0 0 .16493 6.67 6.54)" gradientUnits="userSpaceOnUse"><stop offset="0" class="e6ohnx83n"/><stop offset="1" class="fqlolabaa"/></linearGradient></defs><path fill="url(#SVGEHpaZcAU)" transform="translate(-15.2 -15.04)scale(2.1596)" class="y8mruipzo"/><path fill="url(#SVGeJCxodHS)" transform="translate(-15.2 -15.04)scale(2.1596)" class="hi_6j1bom"/><path fill="url(#SVGiEfnJdZs)" transform="translate(-15.2 -15.04)scale(2.1596)" class="ka_ui7q9x"/></g>`,
		"fallback": "vscode-icons:file-type-liara",
	});
}

export default Component;
