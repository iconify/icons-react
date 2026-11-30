import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sx7k8gb-i.css';
import '../../css/c/cxiajc-ys.css';
import '../../css/t/tc83qob7q.css';
import '../../css/m/mauhgjbeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sx7k8gb-i"/><path class="cxiajc-ys"/><path class="tc83qob7q"/><path class="mauhgjbeb"/></g>`,
		"fallback": "kubai-line:git-branch-minus",
	});
}

export default Component;
