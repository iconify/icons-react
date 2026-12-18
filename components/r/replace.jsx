import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/ha7h4ymxi.css';
import '../../css/x/x6uo8bbvu.css';
import '../../css/d/d9cqipt7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ha7h4ymxi"/><path class="x6uo8bbvu"/><path class="d9cqipt7l"/></g>`,
		"fallback": "kubai-line:replace",
	});
}

export default Component;
