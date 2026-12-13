import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ck3wbsacc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2C12.3843 2 12.7348 2.2201 12.9014 2.5664C13.0679 2.9128 13.0213 3.3248 12.7813 3.625C11.5145 5.2091 11.6405 7.4911 13.0742 8.9258L13.2109 9.0566C14.6506 10.3663 16.8404 10.4459 18.375 9.2188C18.6752 8.9787 19.0872 8.9321 19.4336 9.0986C19.7799 9.2652 20 9.6157 20 10C20 11.2257 19.7238 12.3895 19.2295 13.4297L18.958 14L5.042 14L4.7705 13.4297L4.5957 13.0332C4.2117 12.097 4 11.0724 4 10C4 5.5817 7.5817 2 12 2Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o0uvhru0q {
  d: path("M18.055 13.571L18.326 13C18.758 12.091 19 11.074 19 10C17.018 11.585 14.162 11.427 12.367 9.633C10.573 7.838 10.415 4.982 12 3C8.134 3 5 6.134 5 10C5 11.074 5.242 12.091 5.674 13L5.945 13.571");
}

.smwuvqb5w {
  stroke-opacity: 0.4;
  d: path("M3 17H21M4 21H11M13 21H20");
}
</style><g class="gp_8x1bzb"><path class="ck3wbsacc"/><path class="smwuvqb5w"/><path class="o0uvhru0q"/></g>`,
		"fallback": "keyline-icons:moon-haze-sharp-two-tone",
	});
}

export default Component;
