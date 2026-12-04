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
		"content": `<style>.aiv2x6b6i {
  fill: var(--svg-color--e50000, #e50000);
  d: path("M16.54 12.67h2.86v2.92h1.45a6 6 0 0 0 1.98-.33a5 5 0 0 0 .97-.44a3.6 3.6 0 0 1-.67-1.85a4 4 0 0 1 .7-2.75l.3-.35l.36.29a4.6 4.6 0 0 1 1.8 2.89a4.4 4.4 0 0 1 3.32.3l.39.23l-.2.4a4.1 4.1 0 0 1-4.16 1.99c-2.48 6.17-7.88 9.09-14.41 9.09c-3.38 0-6.48-1.27-8.25-4.26l-.02-.05l-.26-.52a8.3 8.3 0 0 1-.66-4.2l.04-.44h2.45v-2.92h2.86V9.8h5.72V6.94h3.43Z");
}

.n1mjunbsu {
  fill: var(--svg-color--fff, #fff);
}

.rzqlt2bgp {
  d: path("M0 0h2.48v2.48H0zm.2.2h.2v2.07H.2zm.37 0h.2v2.07h-.2zm.38 0h.2v2.07h-.2zm.37 0h.2v2.07h-.2zm.38 0h.2v2.07h-.2zm.38 0h.2v2.07h-.2z");
}

.vc8no4dzl {
  d: path("M12.01 24.57a6 6 0 0 1-3.14-3.09a10 10 0 0 1-2.26.34q-.5.03-1.05.03q-.63 0-1.33-.04a9 9 0 0 0 7 2.77zm-1.82-4.93a.68.68 0 1 1-.68.68a.7.7 0 0 1 .68-.68m0 .2l.18.03a.2.2 0 1 0 .27.27a.49.49 0 1 1-.45-.3");
}
</style><defs><path id="SVGZmL3LeQI" class="rzqlt2bgp"/></defs><path class="aiv2x6b6i"/><g class="n1mjunbsu"><path class="vc8no4dzl"/><use x="5" y="13.14" href="#SVGZmL3LeQI"/><use x="7.86" y="10.28" href="#SVGZmL3LeQI"/><use x="7.86" y="13.14" href="#SVGZmL3LeQI"/><use x="10.72" y="13.14" href="#SVGZmL3LeQI"/><use x="10.71" y="10.28" href="#SVGZmL3LeQI"/><use x="13.57" y="13.14" href="#SVGZmL3LeQI"/><use x="13.57" y="10.28" href="#SVGZmL3LeQI"/><use x="13.57" y="7.42" href="#SVGZmL3LeQI"/><use x="16.43" y="13.14" href="#SVGZmL3LeQI"/></g>`,
		"fallback": "vscode-icons:file-type-dockertest2",
	});
}

export default Component;
