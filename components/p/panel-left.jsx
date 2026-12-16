import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c3cojacil.css';
import '../../css/r/rk3e5koui.css';
import '../../css/y/yj0324b-m.css';
import '../../css/s/seybvab1i.css';
import '../../css/f/fhwwgvwfu.css';
import '../../css/r/rrcoqboms.css';
import '../../css/e/evwi8nmpk.css';
import '../../css/a/abawrubgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c3cojacil wm-shadow"/><path class="rk3e5koui wm-k"/><path class="wm-k yj0324b-m"/><path class="seybvab1i wm-a"/><path class="fhwwgvwfu wm-a"/><path class="rrcoqboms wm-a"/><path class="evwi8nmpk wm-a"/><path class="abawrubgv wm-a"/>`,
		"fallback": "withicons-pastel:panel-left",
	});
}

export default Component;
