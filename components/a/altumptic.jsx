import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fzdfaehss.css';
import '../../css/m/mum6gdnnl.css';
import '../../css/n/n0i4nuh2x.css';

const viewBox = {"width":506,"height":506,"left":8,"top":-11};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fzdfaehss"/><path class="mum6gdnnl"/><path class="n0i4nuh2x"/>`,
		"fallback": "thesvg-color:altumptic",
	});
}

export default Component;
