import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a5kap4w4v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.713 23.3c.618-.087 2.186.34 2.272.959s-.341 1.186-.96 1.272l-23.37 3.277c-.618.087-1.184-.341-1.271-.96s.341-1.185.959-1.271m3.21-12.667l15.09-2.043c.161-.022.31.09.332.251l1.399 11.07a.29.29 0 0 1-.251.33l-15.09 2.044a.295.295 0 0 1-.332-.252l-1.399-11.07a.29.29 0 0 1 .251-.33m3.262-1.75c.211-.37.592-.638 1.008-.71c.393-.066.81.041 1.122.29m6.425-.77a1.46 1.46 0 0 0-1.138-.472c-.398.02-.783.216-1.033.526");
}

.e46uw5b-a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.413 29.97s-2.855 1.255-2.918 3.164c-.068 2.076 1.31 2.606 1.31 2.606");
}

.em-wsdbmx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m31.683 17.65l4.09-1.54m-19.77 3.66l-4.262.195m24.032-3.855c.497-.467 1.135-1.06 1.478-2.547m1.042 3.297s-1.042-.982-2.52-.75m-24.03 3.86c-.601-.323-1.37-.73-2.087-2.078");
}

.j6g08tbme {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24.073 43.54l-16.06-7.686L4 18.484l11.06-13.97l17.8-.054L44 18.36l-3.912 17.39l-16.02 7.782z");
}

.qs4wz3_db {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.373 33.52c1.352 1.877 5.775-2.744 9.291-5.7m13.22-1.762c1.688 1.464 2.982 4.07 1.438 6.613c.4-2.692-3.373-6.652-6.98-2.533s-.031 7.254-.15 7.165");
}

.y2x1fqbcz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.503 21.34s.752-1.218 2.24-1.377m10.75-4.763a2 2 0 1 1-4 0a2 2 0 0 1 4 0m5.27-.75a2 2 0 1 1-4 0a2 2 0 0 1 4 0m-15.43 12.12l-.675-2.438c1.63-.224 2.56.554 3.032 1.924m4.473 7.574c-1.055 4.473 16.44 4.555 12.64 2.106m-12.64-2.106c-1.74.34-3.11 1.57-3.714 2.82m6.504-17.48l.49 4.076m3.29-4.596l.49 4.076m3.28-4.586l.49 4.076m-11.81-2.536l.49 4.076");
}

.zh3vejbey {
  fill: currentColor;
  d: path("M21.243 15.2a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m5.27-.75a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0");
}
</style><path class="j6g08tbme"/><path class="e46uw5b-a"/><path class="qs4wz3_db"/><path class="a5kap4w4v"/><path class="zh3vejbey"/><path class="em-wsdbmx"/><path class="y2x1fqbcz"/>`,
		"fallback": "arcticons:crun",
	});
}

export default Component;
