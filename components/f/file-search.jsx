import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vh9pzj-zc.css';
import '../../css/o/oxi117x2f.css';
import '../../css/l/lk-m_nanh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vh9pzj-zc"/><path class="oxi117x2f"/><path class="lk-m_nanh"/></g>`,
		"fallback": "matita:file-search",
	});
}

export default Component;
