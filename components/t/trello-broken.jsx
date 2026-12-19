import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/xm9rke1pr.css';
import '../../css/x/xak9q5bda.css';
import '../../css/c/cvj4qwjqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="xm9rke1pr"/><path class="xak9q5bda"/><path class="cvj4qwjqw"/></g>`,
		"fallback": "fmicon:trello-broken",
	});
}

export default Component;
