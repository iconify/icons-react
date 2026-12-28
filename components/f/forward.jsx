import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/ofhv-rfpo.css';
import '../../css/m/m_bky9azq.css';
import '../../css/t/tvbr53n9u.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ofhv-rfpo"/><path class="m_bky9azq"/><path class="tvbr53n9u"/></g>`,
		"fallback": "kubai-duotone:forward",
	});
}

export default Component;
