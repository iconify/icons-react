import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o73zni5xg.css';
import '../../css/j/jle-35tdx.css';
import '../../css/t/tc0cj0bpj.css';
import '../../css/i/i-j34sb8f.css';
import '../../css/k/k-oo49v0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o73zni5xg"/><path class="jle-35tdx"/><path class="tc0cj0bpj"/><path class="i-j34sb8f"/><path class="k-oo49v0o"/></g>`,
		"fallback": "kubai-line:notebook-tabs",
	});
}

export default Component;
