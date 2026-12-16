import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j1hlz_4ng.css';
import '../../css/g/gzt2fym2j.css';
import '../../css/p/pzzvdv3nt.css';
import '../../css/s/ssbemsxmg.css';
import '../../css/t/t-4qeipvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j1hlz_4ng wm-a"/><path class="gzt2fym2j wm-k"/><path class="pzzvdv3nt wm-k"/><path class="ssbemsxmg wm-a"/><path class="t-4qeipvq wm-a"/>`,
		"fallback": "withicons-bauhaus:thandai",
	});
}

export default Component;
