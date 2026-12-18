import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ua7j_0m_d.css';
import '../../css/t/tvv5eposa.css';
import '../../css/p/pkgn52b4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ua7j_0m_d"/><path class="tvv5eposa"/><path class="pkgn52b4h"/></g>`,
		"fallback": "biskit:export-square",
	});
}

export default Component;
