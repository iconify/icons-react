import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rizhbdw2i.css';
import '../../css/g/g7ejak3uq.css';
import '../../css/j/jv80dm3cb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rizhbdw2i"/><path class="g7ejak3uq"/><path class="jv80dm3cb"/></g>`,
		"fallback": "kubai-line:stamp",
	});
}

export default Component;
