import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j5759ybwy.css';
import '../../css/v/vb4h6pmuv.css';
import '../../css/w/wughtdb7x.css';
import '../../css/g/gexeqdtki.css';
import '../../css/w/wqu7cv6dt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j5759ybwy"/><path class="vb4h6pmuv"/><circle class="wughtdb7x"/><circle class="gexeqdtki"/><circle class="wqu7cv6dt"/></g>`,
		"fallback": "nodo:watermelon",
	});
}

export default Component;
