import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_oktub4i.css';
import '../../css/t/ttgxykylk.css';
import '../../css/o/oy_umr10b.css';
import '../../css/z/z86i_691m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m_oktub4i"/><path class="ttgxykylk"/><path class="oy_umr10b"/><path class="z86i_691m"/></g>`,
		"fallback": "fmicon:volume-cross-broken",
	});
}

export default Component;
