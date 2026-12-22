import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lzpbt82tp.css';
import '../../css/t/ta4do-bob.css';
import '../../css/t/tlj37oldr.css';
import '../../css/v/v8jr32qfs.css';
import '../../css/j/jc-viffxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="lzpbt82tp"/><path class="ta4do-bob"/><path class="tlj37oldr"/><path class="v8jr32qfs"/><path class="jc-viffxz"/></g>`,
		"fallback": "matita:list-plus",
	});
}

export default Component;
