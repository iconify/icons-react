import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w80iqq_wf.css';
import '../../css/w/wp152kbxg.css';
import '../../css/b/btuy0tw3a.css';
import '../../css/m/mfs985p3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w80iqq_wf"/><path class="wp152kbxg"/><path class="btuy0tw3a"/><path class="mfs985p3o"/></g>`,
		"fallback": "fmicon:bag-2-broken",
	});
}

export default Component;
