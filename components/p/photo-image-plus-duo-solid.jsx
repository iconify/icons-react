import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xqsl5rbyk.css';
import '../../css/u/u0p4dnjby.css';
import '../../css/x/x9v2hswdj.css';
import '../../css/x/xsvlo5liw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xqsl5rbyk"/><path class="u0p4dnjby"/><path class="x9v2hswdj"/><path class="xsvlo5liw"/>`,
		"fallback": "pikaicons:photo-image-plus-duo-solid",
	});
}

export default Component;
