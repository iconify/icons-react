import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u88vfxbxo.css';
import '../../css/i/iq5qkp0kz.css';
import '../../css/n/nm-o6obpo.css';
import '../../css/b/bpgi8bbwx.css';
import '../../css/e/et57j6sqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u88vfxbxo"/><path class="iq5qkp0kz"/><path class="nm-o6obpo"/><path class="bpgi8bbwx"/><path class="et57j6sqy"/></g>`,
		"fallback": "biskit:music-note-2",
	});
}

export default Component;
