import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cf0ksl4df.css';
import '../../css/y/y9btgw6pi.css';
import '../../css/a/at-gnvb8l.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cf0ksl4df"/><path class="y9btgw6pi"/><path class="at-gnvb8l"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:watch-ai",
	});
}

export default Component;
