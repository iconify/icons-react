import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y7smkvnjq.css';
import '../../css/x/xl_2b01gx.css';
import '../../css/y/y24m_ebnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y7smkvnjq"/><path class="xl_2b01gx"/><path class="y24m_ebnb"/></g>`,
		"fallback": "kubai-line:pipette",
	});
}

export default Component;
