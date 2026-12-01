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
		"content": `<style>.bv--vibkw {
  fill: var(--svg-color--b70b0b, #b70b0b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.f4er1y5tb {
  fill: var(--svg-color--007acc, #007acc);
  d: path("M29.9 10.641L25.552 8.9l-9.4 9.159l-5.745-4.37l-1.24.628V24.5l1.233.62l5.737-4.37l9.415 9.15l4.348-1.741zM11.021 21.794v-4.781l2.66 2.376Zm8.513-2.405l5.312-3.974v7.979l-5.319-4Z");
}

.qqareqb0j {
  fill: var(--svg-color--fff, #fff);
  d: path("m19.53 19.389l5.312-3.975v7.979l-5.319-4.004zm-8.509 2.405v-4.781l2.66 2.376z");
}
</style><path class="bv--vibkw"/><path class="f4er1y5tb"/><path class="qqareqb0j"/>`,
		"fallback": "vscode-icons:folder-type-vscode-test3",
	});
}

export default Component;
