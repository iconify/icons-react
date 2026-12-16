import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oh1u2bbei.css';
import '../../css/z/zvv8nm7zg.css';
import '../../css/j/j_l7ft3fr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oh1u2bbei"/><path class="zvv8nm7zg"/><path class="j_l7ft3fr"/></g>`,
		"fallback": "lucide:folder-box",
	});
}

export default Component;
