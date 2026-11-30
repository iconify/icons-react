import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wsgfrkhmj.css';
import '../../css/w/wnz73ybrq.css';
import '../../css/t/t28xtbb9h.css';
import '../../css/o/oi6fkbb2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wsgfrkhmj"/><path class="wnz73ybrq"/><path class="t28xtbb9h"/><path class="oi6fkbb2s"/></g>`,
		"fallback": "kubai-line:quote",
	});
}

export default Component;
