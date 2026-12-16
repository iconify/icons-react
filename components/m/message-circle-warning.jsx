import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/d/dgqk68f6h.css';
import '../../css/g/g44mj7bdx.css';
import '../../css/u/u9qensbti.css';
import '../../css/s/sd0h25zcf.css';
import '../../css/v/vjr9r3b2w.css';
import '../../css/a/aq17whb8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="dgqk68f6h wm-shadow"/><path class="g44mj7bdx"/><path class="u9qensbti"/><path class="sd0h25zcf"/><path class="vjr9r3b2w wm-shine"/><path class="aq17whb8y wm-deco"/></g>`,
		"fallback": "withicons-sticker:message-circle-warning",
	});
}

export default Component;
