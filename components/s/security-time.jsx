import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x_55vocag.css';
import '../../css/o/ofh2ln9yc.css';
import '../../css/c/cubpl5m_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x_55vocag"/><path class="ofh2ln9yc"/><path class="cubpl5m_h"/></g>`,
		"fallback": "fmicon:security-time",
	});
}

export default Component;
