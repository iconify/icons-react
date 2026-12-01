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
		"content": `<style>.a9b8f_x4a {
  fill: var(--svg-color--6d8ab5, #6d8ab5);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.cvemz6bgv {
  fill: var(--svg-color--425c82, #425c82);
  d: path("M20.7 19.5H25v4.3h-4.3zm4.9 0h4.3v4.3h-4.3z");
}

.lgrqnbctz {
  fill: var(--svg-color--101010, #101010);
  d: path("M15.8 19.5h4.3v4.3h-4.3z");
}

.nnvi2ab3c {
  fill: var(--svg-color--425c82, #425c82);
  d: path("M20.7 14.6H25v4.3h-4.3z");
}

.q6o672b8d {
  fill: var(--svg-color--425c82, #425c82);
  d: path("M25.6 24.4h4.3v4.3h-4.3z");
}

.tfcdp3bqw {
  fill: var(--svg-color--101010, #101010);
  d: path("M10.9 24.4h4.3v4.3h-4.3zm4.9 0h4.3v4.3h-4.3zm4.9 0H25v4.3h-4.3z");
}

.tn0y_sbwl {
  fill: var(--svg-color--6d8ab5, #6d8ab5);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="tn0y_sbwl"/><path class="a9b8f_x4a"/><path class="nnvi2ab3c"/><path class="lgrqnbctz"/><path class="cvemz6bgv"/><path class="tfcdp3bqw"/><path class="q6o672b8d"/>`,
		"fallback": "vscode-icons:folder-type-light-devenv-opened",
	});
}

export default Component;
