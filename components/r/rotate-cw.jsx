import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/ld5fkqbkk.css';
import '../../css/g/g2cm1ufzj.css';
import '../../css/x/xmtccjnlj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ld5fkqbkk wm-k"/><path class="g2cm1ufzj wm-a"/><path class="wm-deco xmtccjnlj"/></g>`,
		"fallback": "withicons-kawaii:rotate-cw",
	});
}

export default Component;
