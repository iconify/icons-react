import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iazt-4v3q.css';
import '../../css/u/u8xjvm2mc.css';
import '../../css/c/c39760azn.css';
import '../../css/q/q86aqbgpf.css';
import '../../css/h/hnf_vhgzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iazt-4v3q"/><path class="u8xjvm2mc"/><path class="c39760azn"/><path class="q86aqbgpf"/><path class="hnf_vhgzr"/></g>`,
		"fallback": "kubai-line:test-tubes",
	});
}

export default Component;
