import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fd74x9zjf.css';
import '../../css/i/is6_vcctw.css';
import '../../css/j/j43ucfbne.css';
import '../../css/t/tni7lk0jj.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fd74x9zjf"/><path class="is6_vcctw"/><path class="j43ucfbne"/><path class="tni7lk0jj"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:table-ai",
	});
}

export default Component;
