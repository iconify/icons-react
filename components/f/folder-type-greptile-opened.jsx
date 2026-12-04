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
		"content": `<style>.ea26cp_ay {
  fill: var(--svg-color--3baa80, #3baa80);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.hrpo1sppb {
  fill: var(--svg-color--28e99f, #28e99f);
  d: path("m23.96 12.37l-3.5 3.15l-2.41 2.07l3.11 2.92l3.26-2.79l-2.53-2.36l2.69-2.42l5.21 4.88l-8.75 7.49l-8.36-7.82L21.42 10zm-2.48 13.66l8.5-7.39v3.97L21.47 30zm-8.96-7.7L20.76 26v3.97l-8.24-7.67z");
}

.nqm3ty2uy {
  fill: var(--svg-color--3baa80, #3baa80);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}
</style><path class="nqm3ty2uy"/><path class="ea26cp_ay"/><path class="hrpo1sppb"/>`,
		"fallback": "vscode-icons:folder-type-greptile-opened",
	});
}

export default Component;
