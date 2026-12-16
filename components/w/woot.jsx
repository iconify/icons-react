import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dijfz07ak {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.176 24.979c-.957 3.17-2.914 8.146-5.873 7.398c-1.087-1.183-1.623-2.996-1.99-4.651c-1.238-5.592-1.71-11.212-1.31-16.918c.121-1.717.482-3.284.911-4.94c.186-.72.9-1.385 1.687-1.368l7.608.167c.489.01 1.249.253 1.52.546s.574 1.161.547 1.659c-.337 6.178-1.312 12.19-3.1 18.107M28.1 40.142c-1.92 3.369-6.191 4.238-9.392 2.449c-1.934-1.082-2.74-3.852-1.113-5.496c2.122-2.144 5.508-2.893 8.324-1.99c2.02.648 3.286 3.095 2.18 5.037");
}

.f125p5gwg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.176 24.979c1.788-5.917 2.763-11.929 3.1-18.107c.027-.498-.278-1.366-.548-1.659s-1.03-.535-1.519-.546L21.601 4.5c-.787-.017-1.5.649-1.687 1.367c-.429 1.657-.79 3.224-.91 4.941c-.4 5.706.071 11.326 1.31 16.918c.366 1.655.902 3.468 1.989 4.651c2.96.748 4.916-4.229 5.873-7.399M28.1 40.142c1.106-1.942-.16-4.39-2.18-5.037c-2.816-.903-6.202-.154-8.324 1.99c-1.626 1.644-.821 4.414 1.113 5.496c3.2 1.789 7.473.92 9.391-2.449");
}
</style><path class="f125p5gwg"/><path class="dijfz07ak"/>`,
		"fallback": "arcticons:woot",
	});
}

export default Component;
