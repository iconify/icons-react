import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/crie9r7xp.css';
import '../../css/y/yjkk_qt3v.css';
import '../../css/q/q7gjkubwk.css';
import '../../css/c/cvb415l6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="crie9r7xp"/><path class="yjkk_qt3v"/><path class="q7gjkubwk"/><path class="cvb415l6v"/></g>`,
		"fallback": "matita:folder-kanban",
	});
}

export default Component;
