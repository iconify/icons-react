import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pm50_ibkr.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cd2m1pbqi.css';
import '../../css/s/s1soicays.css';
import '../../css/g/gsm4sis9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pm50_ibkr secondary"/><g class="dt0cm9dhy primary"><path class="cd2m1pbqi"/><path class="s1soicays"/><path class="gsm4sis9y"/></g>`,
		"fallback": "iconaut:combination-lock-duo",
	});
}

export default Component;
