import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/ybd57mbdb.css';
import '../../css/p/pt1tiwtoc.css';
import '../../css/d/dju4dzh4i.css';
import '../../css/r/rawn_zxoz.css';
import '../../css/e/eilv3ydef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wm-k ybd57mbdb"/><path class="pt1tiwtoc wm-k"/><path class="dju4dzh4i wm-k"/><path class="rawn_zxoz wm-shine"/><path class="eilv3ydef wm-deco"/></g>`,
		"fallback": "withicons-anime:jalebi",
	});
}

export default Component;
