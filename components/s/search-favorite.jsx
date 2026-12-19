import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iaras6but.css';
import '../../css/m/md98lksaf.css';
import '../../css/a/afhjqfces.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iaras6but"/><path class="md98lksaf"/><path class="afhjqfces"/></g>`,
		"fallback": "fmicon:search-favorite",
	});
}

export default Component;
