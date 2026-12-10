import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n7k4kcc7c.css';
import '../../css/k/kjr8fkb8e.css';
import '../../css/k/kq3a91jng.css';

const viewBox = {"width":126,"height":57};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n7k4kcc7c"><path clip-rule="evenodd" class="kjr8fkb8e"/><path class="kq3a91jng"/></g>`,
		"fallback": "thesvg-color:be-my-eyes",
	});
}

export default Component;
