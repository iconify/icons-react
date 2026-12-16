import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/f/fu2qacb5u.css';
import '../../css/r/rxfux6b9s.css';
import '../../css/g/ga_dtpboh.css';
import '../../css/f/fctyqkb5i.css';
import '../../css/n/nqsz805va.css';
import '../../css/z/zcmebkb1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="fu2qacb5u wm-shadow"/><path class="rxfux6b9s"/><path class="ga_dtpboh"/><path class="fctyqkb5i"/><path class="nqsz805va wm-shine"/><path class="wm-deco zcmebkb1u"/></g>`,
		"fallback": "withicons-sticker:rugby",
	});
}

export default Component;
