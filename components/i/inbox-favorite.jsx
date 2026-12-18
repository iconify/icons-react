import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/b/b0fbupqrb.css';
import '../../css/l/lv2rg8xpj.css';
import '../../css/n/n9mvhhbjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="b0fbupqrb"/><path class="lv2rg8xpj"/><path class="n9mvhhbjy"/></g>`,
		"fallback": "biskit:inbox-favorite",
	});
}

export default Component;
