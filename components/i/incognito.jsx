import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhlnfob5x.css';
import '../../css/k/kw_qidm_b.css';
import '../../css/o/o69h8cbfw.css';
import '../../css/z/zkckyqbcl.css';
import '../../css/c/cjap-grqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lhlnfob5x"/><path class="kw_qidm_b"/><path class="o69h8cbfw"/><path class="zkckyqbcl"/><path class="cjap-grqn"/></g>`,
		"fallback": "biskit:incognito",
	});
}

export default Component;
