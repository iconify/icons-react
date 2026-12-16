import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/caeoxxbdz.css';
import '../../css/q/qoredfbth.css';
import '../../css/g/g4_urseqs.css';
import '../../css/d/d63hvxpvz.css';
import '../../css/t/ts34ztm5g.css';
import '../../css/t/tgecrbkor.css';
import '../../css/r/rn9xlqbgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="caeoxxbdz wm-shadow"/><path class="qoredfbth wm-k"/><path class="g4_urseqs wm-k"/><path class="d63hvxpvz wm-k"/><path class="ts34ztm5g wm-k"/><path class="tgecrbkor wm-k"/><path class="rn9xlqbgu wm-shine"/>`,
		"fallback": "withicons-pastel:move-diagonal",
	});
}

export default Component;
