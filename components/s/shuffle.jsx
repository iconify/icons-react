import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xwdqa2ffs.css';
import '../../css/b/bo8yq1pne.css';
import '../../css/y/yu88d-klb.css';
import '../../css/f/fm1k_ubpf.css';
import '../../css/f/fpradxb4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xwdqa2ffs"/><path class="bo8yq1pne"/><path class="yu88d-klb"/><path class="fm1k_ubpf"/><path class="fpradxb4i"/></g>`,
		"fallback": "fmicon:shuffle",
	});
}

export default Component;
