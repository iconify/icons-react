import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jl95ddc-s.css';
import '../../css/w/wgx5x63db.css';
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
		"content": `<g class="hntgybcog"><path class="jl95ddc-s"/><path class="wgx5x63db"/><path class="bo8yq1pne"/><path class="yu88d-klb"/><path class="fm1k_ubpf"/><path class="fpradxb4i"/></g>`,
		"fallback": "fmicon:shuffle-broken",
	});
}

export default Component;
