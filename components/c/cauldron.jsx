import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s-srr_bap.css';
import '../../css/k/kjaq6w4et.css';
import '../../css/g/gnr__7b4k.css';
import '../../css/v/v_gnnn-1f.css';
import '../../css/h/hw75gbejg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s-srr_bap wm-k"/><path class="kjaq6w4et wm-k"/><path class="gnr__7b4k wm-k"/><path class="v_gnnn-1f wm-k"/><path class="hw75gbejg wm-s"/>`,
		"fallback": "withicons-bauhaus:cauldron",
	});
}

export default Component;
